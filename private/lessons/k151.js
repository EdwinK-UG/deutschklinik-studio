/* Kapitel 62 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 151,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Wann passiert was? Nebensätze der Zeit",
 "kicker": "Erst stimmen, dann spielen.",
 "intro": "Mit einem Zeit-Konnektor zeigst du, wie zwei Handlungen zueinander stehen: Sie laufen gleichzeitig, eine kommt vor der anderen, eine beginnt oder endet, oder etwas wiederholt sich. Besonders wichtig sind der Unterschied zwischen wenn und als und die Zeitformen nach nachdem.",
 "hero": "Bevor Jonas übt, stimmt er seine Gitarre – und sobald er spielt, kommt der Hund.",
 "scene": {
  "kind": "timeline",
  "bubble": "*Nachdem* er die Gitarre *gestimmt hat*, spielt er.",
  "label": "vorher – jetzt – später",
  "alt": "Ein Zeitstrahl mit vorher, jetzt und später."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Zehn Konnektoren für Zeitbeziehungen",
   "head": [
    "Konnektor",
    "Was im Nebensatz passiert",
    "Beispiel"
   ],
   "rows": [
    [
     "während",
     "läuft gleichzeitig mit dem Hauptsatz",
     "{e:Während} Jonas übt, schläft der Hund unter dem Tisch."
    ],
    [
     "nachdem",
     "ist vorher passiert (Handlung 1 → Handlung 2)",
     "{e:Nachdem} Jonas eine Stunde geübt hat, tun ihm die Finger weh."
    ],
    [
     "bevor / ehe",
     "passiert später (Handlung 2 ← Handlung 1)",
     "{e:Bevor} er anfängt, stimmt er die Gitarre."
    ],
    [
     "bis",
     "markiert das Ende einer Phase",
     "{e:Bis} das Lied sitzt, spielt er es immer wieder."
    ],
    [
     "seit / seitdem",
     "hat in der Vergangenheit begonnen und dauert noch an (meist Präsens)",
     "{e:Seit} er Unterricht nimmt, hört er Musik ganz anders."
    ],
    [
     "wenn",
     "wiederholt sich (auch früher) oder passiert einmal jetzt oder später",
     "{e:Wenn} er übt, (dann) schließt die Nachbarin das Fenster."
    ],
    [
     "als",
     "passiert einmal in der Vergangenheit (auch ein Zeitraum)",
     "{e:Als} er zum ersten Mal auf der Bühne stand, zitterten seine Hände."
    ],
    [
     "solange",
     "läuft parallel, bis eine der Phasen zu Ende ist",
     "{e:Solange} er spielt, bleibt der Hund ruhig liegen."
    ],
    [
     "sobald / sowie",
     "ist der Startpunkt: sofort, wenn …",
     "{e:Sobald} er die Gitarre auspackt, kommt der Hund angelaufen."
    ],
    [
     "sooft",
     "jedes Mal, wenn …",
     "{e:Sooft} er dieses Lied spielt, muss seine Schwester lachen."
    ]
   ],
   "foot": "Das Verb mit Personalendung rückt im Nebensatz ans Ende. Zwischen Haupt- und Nebensatz steht immer ein Komma (mehr dazu im Kapitel über die Kommasetzung).",
   "scene": {
    "kind": "time-span",
    "bubble": "*Seit* er Unterricht *nimmt*, …",
    "label": "Beginn früher, dauert bis heute",
    "alt": "Eine Zeitspanne von einem Punkt in der Vergangenheit bis heute."
   }
  },
  {
   "type": "cards",
   "title": "wenn oder als?",
   "items": [
    {
     "t": "wenn: immer wieder",
     "k": "ac",
     "s": "Gegenwart und Vergangenheit",
     "ex": "{e:Wenn} wir früher bei Oma waren, gab es Pfannkuchen."
    },
    {
     "t": "wenn: einmal, jetzt oder später",
     "k": "ac",
     "s": "Gegenwart und Zukunft",
     "ex": "{e:Wenn} der Film zu Ende ist, rufe ich dich an."
    },
    {
     "t": "als: einmal in der Vergangenheit",
     "k": "d",
     "s": "ein Ereignis",
     "ex": "{e:Als} das Licht ausging, schrien alle."
    },
    {
     "t": "als: ein abgeschlossener Zeitraum",
     "k": "d",
     "s": "Kindheit, Alter, Studium",
     "ex": "{e:Als} ich zehn war, wohnten wir in Kenia."
    }
   ],
   "foot": "Prüffrage: Ist es in der Vergangenheit genau einmal passiert? Dann als. In allen anderen Fällen wenn. Signalwörter für wenn: immer, jedes Mal, oft, früher … immer."
  },
  {
   "type": "grid",
   "title": "nachdem verlangt eine frühere Zeitstufe",
   "head": [
    "Hauptsatz",
    "nachdem-Satz",
    "Beispiel"
   ],
   "rows": [
    [
     "Präsens",
     "Perfekt",
     "Nachdem ich {v:gegessen habe}, {v:räume} ich auf."
    ],
    [
     "Präteritum",
     "Plusquamperfekt",
     "Nachdem ich {v:gegessen hatte}, {v:räumte} ich auf."
    ],
    [
     "Perfekt",
     "Plusquamperfekt",
     "Ich {v:habe} aufgeräumt, nachdem ich {v:gegessen hatte}."
    ]
   ],
   "foot": "Die Handlung im nachdem-Satz ist abgeschlossen, bevor die Handlung im Hauptsatz beginnt. Deshalb steht sie eine Zeitstufe weiter zurück (siehe auch das Kapitel zum Plusquamperfekt). Bei seit(dem) stehen dagegen oft Perfekt und Präsens nebeneinander: Seit ich umgezogen bin, habe ich mehr Platz.",
   "scene": {
    "kind": "timeline",
    "bubble": "Nachdem ich *gegessen hatte*, räumte ich auf.",
    "label": "erst essen, dann aufräumen",
    "alt": "Zeitstrahl: zuerst essen, danach aufräumen."
   }
  },
  {
   "type": "cards",
   "title": "Wo steht der Nebensatz?",
   "items": [
    {
     "t": "Nebensatz zuerst",
     "k": "ac",
     "p": "Der Hauptsatz beginnt direkt mit dem Verb.",
     "ex": "Sobald es dunkel wird, {v:gehen} die Laternen an."
    },
    {
     "t": "Nebensatz danach",
     "k": "ac",
     "p": "Der Hauptsatz steht vorn, der Nebensatz folgt nach dem Komma.",
     "ex": "Die Laternen gehen an, sobald es dunkel wird."
    },
    {
     "t": "wenn …, dann …",
     "k": "d",
     "p": "Nach einem vorangestellten wenn-Satz darf der Hauptsatz mit dann beginnen.",
     "ex": "Wenn es dunkel wird, {e:dann} gehen die Laternen an."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Einmal in der Vergangenheit → {e:als}, sonst {e:wenn}. {e:nachdem} → eine Zeitstufe zurück. Komma zwischen Haupt- und Nebensatz – und nach dem Nebensatz kommt sofort das {v:Verb}."
  }
 ],
 "examples": [
  "{e:Während} der Regen aufs Dach trommelt, lese ich.",
  "{e:Als} wir in Mombasa ankamen, war es schon dunkel.",
  "{e:Nachdem} Selin die Prüfung bestanden hatte, feierte sie mit ihren Freundinnen.",
  "Warte bitte, {e:bis} ich zurück bin."
 ],
 "exercises": [
  {
   "id": "ga62-u1",
   "type": "type",
   "title": "Welcher Konnektor passt zur Zeitbeziehung?",
   "instr": "Verbinde die beiden Handlungen zu einem Satz in der Ich-Form im Präsens. Die Angabe in Klammern sagt dir, welche Zeitbeziehung gemeint ist. Beginne mit dem Nebensatz.",
   "commas": true,
   "source": {
    "chapter": 62,
    "exercise": "1"
   },
   "items": [
    {
     "q": "1. die Pflanzen gießen – 2. die Zeitung lesen (Aktion 1 → Aktion 2)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem ich die Pflanzen gegossen habe, dann lese ich die Zeitung",
      "Nachdem ich die Pflanzen gegossen habe, lese ich die Zeitung"
     ]
    },
    {
     "q": "1. das Haus verlassen – 2. alle Fenster schließen (Aktion 2 → Aktion 1)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bevor ich das Haus verlasse, schließe ich alle Fenster",
      "Ehe ich das Haus verlasse, schließe ich alle Fenster"
     ]
    },
    {
     "q": "kochen – Podcasts hören (zwei parallele Aktionen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während ich koche, höre ich Podcasts",
      "Solange ich koche, höre ich Podcasts"
     ]
    },
    {
     "q": "Fahrrad fahren – immer einen Helm tragen (Routine)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ich Fahrrad fahre, dann trage ich immer einen Helm",
      "Wenn ich Fahrrad fahre, trage ich immer einen Helm",
      "Sooft ich Fahrrad fahre, trage ich immer einen Helm",
      "Sooft ich Fahrrad fahre, trage ich einen Helm",
      "Immer wenn ich Fahrrad fahre, trage ich immer einen Helm",
      "Immer wenn ich Fahrrad fahre, trage ich einen Helm"
     ]
    },
    {
     "q": "der Bus kommt – Musik hören (Ende einer Aktion)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bis der Bus kommt, höre ich Musik"
     ]
    },
    {
     "q": "zu Hause ankommen – die Schuhe ausziehen (Anfang einer Aktion)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sobald ich zu Hause ankomme, ziehe ich sofort die Schuhe aus",
      "Sobald ich zu Hause ankomme, ziehe ich die Schuhe aus",
      "Sowie ich zu Hause ankomme, ziehe ich sofort die Schuhe aus",
      "Sowie ich zu Hause ankomme, ziehe ich die Schuhe aus"
     ]
    },
    {
     "q": "ich bin umgezogen – ich habe einen kürzeren Arbeitsweg (Beginn in der Vergangenheit, dauert noch an)",
     "pre": "",
     "end": ".",
     "ok": [
      "Seit ich umgezogen bin, habe ich einen kürzeren Arbeitsweg",
      "Seitdem ich umgezogen bin, habe ich einen kürzeren Arbeitsweg"
     ]
    }
   ]
  },
  {
   "id": "ga62-u2",
   "type": "type",
   "title": "Ferien beim Onkel: wenn oder als?",
   "instr": "Mach aus zwei Sätzen einen: Der erste Satz wird zum Nebensatz und steht vorn; die Zeitform bleibt. Entscheide zwischen wenn und als.",
   "commas": true,
   "source": {
    "chapter": 62,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Ich bin früher im Sommer immer zu meinem Onkel gefahren. Wir haben im See geangelt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ich früher im Sommer immer zu meinem Onkel gefahren bin, dann haben wir im See geangelt",
      "Wenn ich früher im Sommer immer zu meinem Onkel gefahren bin, haben wir im See geangelt",
      "Wenn ich früher im Sommer zu meinem Onkel gefahren bin, dann haben wir im See geangelt",
      "Wenn ich früher im Sommer zu meinem Onkel gefahren bin, haben wir im See geangelt",
      "Immer wenn ich früher im Sommer zu meinem Onkel gefahren bin, haben wir im See geangelt"
     ]
    },
    {
     "q": "Letzten August besuchte ich meinen Onkel. Es regnete die ganze Zeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als ich letzten August meinen Onkel besuchte, regnete es die ganze Zeit"
     ]
    },
    {
     "q": "Mein Onkel wollte zum Bahnhof fahren. Ich lieh ihm mein Fahrrad.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als mein Onkel zum Bahnhof fahren wollte, lieh ich ihm mein Fahrrad"
     ]
    },
    {
     "q": "Ich war acht Jahre alt. Mein Onkel hat mir das Schwimmen beigebracht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als ich acht Jahre alt war, hat mir mein Onkel das Schwimmen beigebracht",
      "Als ich acht Jahre alt war, hat mein Onkel mir das Schwimmen beigebracht"
     ]
    },
    {
     "q": "Ich half als Kind oft auf dem Hof. Ich durfte damals immer mit dem Traktor fahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ich als Kind oft auf dem Hof half, dann durfte ich damals immer mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, dann durfte ich damals mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, dann durfte ich immer mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, dann durfte ich mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, durfte ich damals immer mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, durfte ich damals mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, durfte ich immer mit dem Traktor fahren",
      "Wenn ich als Kind oft auf dem Hof half, durfte ich mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, dann durfte ich damals immer mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, dann durfte ich damals mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, dann durfte ich immer mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, dann durfte ich mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, durfte ich damals immer mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, durfte ich damals mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, durfte ich immer mit dem Traktor fahren",
      "Wenn ich als Kind auf dem Hof half, durfte ich mit dem Traktor fahren"
     ]
    }
   ]
  },
  {
   "id": "ga62-u3",
   "type": "fill",
   "title": "Bruno und die Postbotin",
   "instr": "Ergänze wenn oder als.",
   "source": {
    "chapter": 62,
    "exercise": "3"
   },
   "items": [
    "[[Wenn]] Frau Demir morgens mit ihrem gelben Postrad in unsere Straße biegt, fangen alle Hunde an zu bellen.",
    "[[Als]] sie im letzten Winter zum ersten Mal ein Paket zu uns brachte, versteckte sich unser Hund Bruno unter dem Sofa.",
    "Er kam erst wieder hervor, [[als]] sie längst weg war.",
    "Bruno durfte damals nie in den Flur, [[wenn]] Besuch kam.",
    "Doch [[als]] Frau Demir ihm eine Woche später einen Hundekeks durch den Briefschlitz schob, war das Eis gebrochen.",
    "Seitdem wartet Bruno jeden Morgen an der Tür, und [[wenn]] er ihr Postrad hört, wedelt er wie verrückt mit dem Schwanz.",
    "Neulich, [[als]] sie Urlaub hatte und ein Kollege die Post brachte, hat Bruno ihn nicht einmal angeschaut.",
    "[[Wenn]] Frau Demir im nächsten Frühjahr in Rente geht, wird Bruno sie bestimmt vermissen."
   ],
   "perGap": true
  },
  {
   "id": "ga62-u4",
   "type": "type",
   "title": "Besuch am Wochenende: Zeitformen mit nachdem",
   "instr": "Ergänze den Satzteil mit den Wörtern in Klammern. Wähle die Zeitform so, dass die Zeitstufen zu nachdem passen.",
   "commas": false,
   "source": {
    "chapter": 62,
    "exercise": "4"
   },
   "items": [
    {
     "q": "(mit der Renovierung fertig sein)",
     "pre": "Ich habe die Gäste eingeladen, nachdem ich",
     "end": ".",
     "ok": [
      "mit der Renovierung fertig gewesen war"
     ]
    },
    {
     "q": "(die Zutaten kaufen)",
     "pre": "Ich backe einen Apfelkuchen, nachdem ich",
     "end": ".",
     "ok": [
      "die Zutaten gekauft habe"
     ]
    },
    {
     "q": "(zurückkommen)",
     "pre": "Nachdem mein Mann vom Training",
     "end": ", decken wir zusammen den Tisch.",
     "ok": [
      "zurückgekommen ist"
     ]
    },
    {
     "q": "(spazieren gehen)",
     "pre": "Nachdem wir in Ruhe gegessen hatten,",
     "end": ".",
     "ok": [
      "sind wir noch spazieren gegangen",
      "sind wir spazieren gegangen",
      "gingen wir noch spazieren",
      "gingen wir spazieren"
     ]
    },
    {
     "q": "(wir sehr müde sein)",
     "pre": "",
     "end": ", nachdem wir vom Spaziergang zurückgekommen waren.",
     "ok": [
      "Wir waren sehr müde",
      "Wir sind sehr müde gewesen"
     ]
    },
    {
     "q": "(wir früh schlafen gehen)",
     "pre": "",
     "end": ", nachdem wir unsere Gäste verabschiedet hatten.",
     "ok": [
      "Wir sind früh schlafen gegangen",
      "Wir gingen früh schlafen"
     ]
    },
    {
     "q": "(wir lange wach liegen)",
     "pre": "",
     "end": ", nachdem wir am Abend noch einen starken Kaffee getrunken haben.",
     "ok": [
      "Wir liegen lange wach"
     ]
    }
   ]
  },
  {
   "id": "ga62-u5",
   "type": "fill",
   "title": "Mein Abend: Konnektoren einsetzen",
   "instr": "Ergänze die Konnektoren aus dem Kasten. Jeder passt genau einmal.",
   "bank": [
    "als",
    "bevor",
    "bis",
    "ehe",
    "nachdem",
    "seit",
    "sobald",
    "solange",
    "sooft",
    "während"
   ],
   "source": {
    "chapter": 62,
    "exercise": "5"
   },
   "items": [
    "[[Nachdem]] ich zehn Minuten im Bett gelesen habe, schlafe ich meistens ein.",
    "[[Bevor|Ehe]] ich ins Bett gehe, lüfte ich das Schlafzimmer.",
    "[[Während|Solange]] die Waschmaschine läuft, bügle ich die Hemden von gestern.",
    "[[Sobald|Sowie]] der Tee fertig ist, setze ich mich aufs Sofa und lese, [[bis]] mir die Augen zufallen.",
    "[[Seit|Seitdem]] ich einen Hund habe, gehe ich abends noch eine Runde, [[ehe|bevor]] ich mir die Zähne putze.",
    "[[Als]] ich noch zur Schule ging, durfte ich am Wochenende lesen, [[solange]] ich wollte. Heute schlafe ich dagegen nach drei Seiten ein, [[sooft]] ich ein Buch aufschlage."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Zwei Handlungen verbinden",
  "intro": "Verbinde die beiden Bilder mit dem Konnektor. Beginne mit dem Nebensatz.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "coffee",
      "frühstücken"
     ],
     [
      "x",
      "newspaper",
      "danach Nachrichten lesen"
     ],
     [
      "e",
      "",
      "nachdem"
     ]
    ],
    "say": "{e:Nachdem} ich gefrühstückt {v:habe}, {v:lese} ich die Nachrichten."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Rad fahren"
     ],
     [
      "x",
      "music",
      "gleichzeitig pfeifen"
     ],
     [
      "e",
      "",
      "während"
     ]
    ],
    "say": "{e:Während} ich Rad {v:fahre}, {v:pfeife} ich."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "abfliegen"
     ],
     [
      "x",
      "phone",
      "vorher Mama anrufen"
     ],
     [
      "e",
      "",
      "bevor"
     ]
    ],
    "say": "{e:Bevor} ich {v:abfliege}, {v:rufe} ich Mama {t:an}."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "die Sonne geht auf"
     ],
     [
      "x",
      "footprints",
      "sofort loswandern"
     ],
     [
      "e",
      "",
      "sobald"
     ]
    ],
    "say": "{e:Sobald} die Sonne {v:aufgeht}, {v:wandern} wir {t:los}."
   },
   {
    "cue": [
     [
      "x",
      "baby",
      "letztes Jahr: ein Kind bekommen"
     ],
     [
      "x",
      "moon",
      "seitdem wenig schlafen"
     ],
     [
      "e",
      "",
      "seit"
     ]
    ],
    "say": "{e:Seit} wir ein Kind {v:haben}, {v:schlafen} wir wenig."
   },
   {
    "cue": [
     [
      "x",
      "school",
      "einmal: mit sechs in die Schule kommen"
     ],
     [
      "x",
      "smile",
      "sehr stolz sein"
     ],
     [
      "e",
      "",
      "als / wenn?"
     ]
    ],
    "say": "{e:Als} ich in die Schule {v:kam}, {v:war} ich sehr stolz."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "früher: jedes Mal Regen"
     ],
     [
      "x",
      "house",
      "drinnen spielen"
     ],
     [
      "e",
      "",
      "als / wenn?"
     ]
    ],
    "say": "{e:Wenn} es früher {v:regnete}, {v:spielten} wir drinnen."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "der Film ist zu Ende"
     ],
     [
      "x",
      "armchair",
      "bis dahin sitzen bleiben"
     ],
     [
      "e",
      "",
      "bis"
     ]
    ],
    "say": "{e:Bis} der Film zu Ende {v:ist}, {v:bleibe} ich sitzen."
   }
  ]
 },
 "source": {
  "chapter": 62,
  "partners": []
 },
 "exercisePaging": true
});
